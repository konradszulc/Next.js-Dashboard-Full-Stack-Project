'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import postgres from 'postgres';
import { signIn } from '@/auth';
import { AuthError } from 'next-auth';

const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

//Chapter 13: utilizing existing zod schema to validate form data before creating or updating an invoice in the database
const FormSchema = z.object({
    id: z.string(),
    customerId: z.string({
        invalid_type_error: 'Please select a customer',
    }),
    amount: z.coerce
        .number()
        .gt(0, { message: 'Please enter an amount greater than $0.' }),
    status: z.enum(['pending', 'paid'], {
        invalid_type_error: 'Please select an invoice status.',
    }),
    date: z.string(),
});

//zod to update the expected types
const CreateInvoice = FormSchema.omit({ id: true, date: true });
const UpdateInvoice = FormSchema.omit({ id: true, date: true });

// Define the State type for the form state, including optional errors and message properties
export type State = {
    errors?: {
        customerId?: string[];
        amount?: string[];
        status?: string[];
    };
    message?: string | null;
};

// This function will create a new invoice in the database based on the provided form data
export async function createInvoice(prevState: State, formData: FormData) {
    //This Validates form field using Zod
    const validatedFields = CreateInvoice.safeParse({
        customerId: formData.get('customerId'),
        amount: formData.get('amount'),
        status: formData.get('status'),
    });

    //If Form validation fails, this returns errors early, otherwise, will just conintue
    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing Fields. Failed to Create Invoice.',
        };
    }
    //Prepation of data for being put into database
    const { customerId, amount, status } = validatedFields.data;
    const amountInCents = amount * 100;
    //monetary values should be in cents in database to prevent Floating point errors 
    const date = new Date().toISOString().split('T')[0];

    try {
        await sql` 
    INSERT INTO invoices (customer_id, amount, status, date)
    VALUES (${customerId}, ${amountInCents}, ${status}, ${date})
    `;
    } catch (error) {
        //A specific error will now be shown
        return {
            message: 'Failed to Create Invoice - Database Error'
        };
    }
    revalidatePath('/dashboard/invoices');
    revalidatePath('/dashboard'); //revalidates the dashboard page to update the invoice latest status on the dashboard page and total invoices count
    //This will revalidate the invoices page so that the new invoice will be displayed after creation and redirect the user
    redirect('/dashboard/invoices');
}

// This function will update an existing invoice in the database based on the provided id and form data
export async function updateInvoice(id: string, prevState: State, formData: FormData) {
    const validatedFields = UpdateInvoice.safeParse({
        customerId: formData.get('customerId'),
        amount: formData.get('amount'),
        status: formData.get('status'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing Fields. Failed to Create Invoice.',
        };
    }

    const { customerId, amount, status } = validatedFields.data;
    const amountInCents = amount * 100;

    //try/catch blocks for both update and create to log message if any issues updating or creating
    try {
        await sql`
    UPDATE invoices
    SET customer_id = ${customerId}, amount = ${amountInCents}, status = ${status}
    WHERE id = ${id}
  `;
    } catch (error) {
        return {
            message: 'Failed to Update Invoice - Database Error'
        };
    }
    revalidatePath('/dashboard/invoices');
    revalidatePath('/dashboard'); //revalidates the dashboard page to update the invoice latest status on the dashboard page
    redirect('/dashboard/invoices');
}

// This function will delete an existing invoice from the database based on the provided id
export async function deleteInvoice(id: string) {
    //will cause error uncomment for testing
    //throw new Error('Failed to Delete Invoice');
    await sql`DELETE FROM invoices WHERE id = ${id}`;
    revalidatePath('/dashboard/invoices');
    revalidatePath('/dashboard'); //revalidates the dashboard page to update the invoice latest status on the dashboard page and total invoices count
}

// This function will authenticate a user based on the provided email and password Chapter 14 
export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  try {
    await signIn('credentials', formData);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}