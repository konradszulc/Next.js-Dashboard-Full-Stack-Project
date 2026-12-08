import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import type { User } from '@/app/lib/definitions';
import bcrypt from 'bcrypt';
import postgres from 'postgres';

// This initializes the PostgreSQL client using the connection string from environment variables
const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

// Function to fetch a user from the database based on their email
async function getUser(email: string): Promise<User | undefined> {
    try {
        const user = await sql<User[]>`SELECT * FROM users WHERE email=${email}`;
        return user[0];
    } catch (error) {
        console.error('Failed to fetch user:', error);
        throw new Error('Failed to fetch user.');
    }
}
// Export the NextAuth instance with the authConfig and Credentials provider
export const { auth, signIn, signOut } = NextAuth({
    ...authConfig,
    providers: [Credentials({
        async authorize(credentials) {
            // Validate the credentials using Zod
            const parsedCredentials = z.object({
                email: z.string().email(), password: z.string().min(6)
            }).safeParse(credentials);
            // If the credentials are valid, fetch the user from the database
            if (parsedCredentials.success) {
                const { email, password } = parsedCredentials.data;
                const user = await getUser(email);
                if (!user) return null; // User not found
                const passwordsMatch = await bcrypt.compare(password, user.password); // Compare the provided password with the hashed password in the database using bcrypt
                if (passwordsMatch) return user;
            }
            console.log('Invalid Credentials');
            return null;
        },
    }),
    ],
});