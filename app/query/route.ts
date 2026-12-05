//import postgres from 'postgres';

//const sql = postgres(process.env.POSTGRES_URL!, { ssl: 'require' });

//async function listInvoices() {
  //const data = await sql`
		//SELECT invoices.amount, customers.name
		//FROM invoices
		//JOIN customers ON invoices.customer_id = customers.id
		//WHERE invoices.amount = 666;
	//`;

  //return data;
//}

//export async function GET() {
  //try {
    //return Response.json(await listInvoices());
  //} catch (error) {
    //return Response.json({ error }, { status: 500 });
  //}
//}

//This was a query route used to test the connection to the database, which worked as intended, to keep it for learning purposes will comment out the code instead of deleting it.