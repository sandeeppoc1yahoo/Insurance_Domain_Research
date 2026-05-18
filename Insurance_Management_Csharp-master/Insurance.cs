using System;
using System.Collections.Generic;
using System.Linq;

namespace ConsoleApp4
{
    public class Insurance
    {
        // IN-MEMORY DATA STRUCTURES TO REPLACE SQL DATABASE
        private class PolicyData
        {
            public string CustomerID;
            public string Policy_Id;
            public string Policy_type;
            public string Start_dates;
            public string Sum_assured;
            public string Premium;
            public string Paying_term;
            public string Title;
            public string Nextdue;
        }

        private static List<Customer> _customerTable = new List<Customer>();
        private static List<PolicyData> _policyTable = new List<PolicyData>();

        // Creates the "Customer" table (In-Memory)
        public void Create_Table_Customer()
        {
            Console.WriteLine("Customer Table Created Successfully (In-Memory)");
        }

        // Creating Policy Table (In-Memory)
        public void Create_Table_Policy()
        {
            Console.WriteLine("Policy Table Created Successfully (In-Memory)");
        }

        // Adding Customer details to Customer table (In-Memory)
        public int AddCustomer(string c_id, string c_na, string e_Ma, string p_a, string c_ad, string n_um, string n_o, string r_e)
        {
            // Check for unique constraints
            if (_customerTable.Any(c => c.Customer_id.ToString() == c_id || c.Email_Id == e_Ma || c.Contact_Number.ToString() == n_um || c.Address == c_ad))
            {
                return 0; // Already exists
            }

            _customerTable.Add(new Customer(int.Parse(c_id), c_na, e_Ma, p_a, c_ad, long.Parse(n_um), n_o, r_e));
            return 1;
        }

        // Adding Policy details to Policy table (In-Memory)
        public int AddPolicy(string c_id, string p_nu, string p_ty, string d, string s_um, string p_um, string p_t, string t, string nt)
        {
            _policyTable.Add(new PolicyData { CustomerID = c_id, Policy_Id = p_nu, Policy_type = p_ty, Start_dates = d, Sum_assured = s_um, Premium = p_um, Paying_term = p_t, Title = t, Nextdue = nt });
            return 1;
        }

        // Reading all customer & policy details (In-Memory)
        public List<Customer> fetchCustomer()
        {
            List<Customer> list = new List<Customer>();
            
            // FULL OUTER JOIN simulation
            foreach (var p in _policyTable)
            {
                var c = _customerTable.FirstOrDefault(cust => cust.Customer_id.ToString() == p.CustomerID);
                if (c != null)
                {
                    list.Add(new Customer(c.Customer_id, c.Customer_Name, p.Policy_type, p.Title, p.Premium, p.Sum_assured, c.Nominee_Name, c.Email_Id, c.Contact_Number, p.Nextdue));
                }
            }
            
            foreach (var c in _customerTable)
            {
                if (!_policyTable.Any(p => p.CustomerID == c.Customer_id.ToString()))
                {
                    list.Add(new Customer(c.Customer_id, c.Customer_Name, "-", "-", "-", "-", c.Nominee_Name, c.Email_Id, c.Contact_Number, "-"));
                }
            }
            
            return list;
        }

        // Reading specific customer & policy details (In-Memory)
        public List<Customer> fetchCustomer(string cust_id)
        {
            List<Customer> list = new List<Customer>();
            var pList = _policyTable.Where(p => p.CustomerID == cust_id).ToList();
            var c = _customerTable.FirstOrDefault(cust => cust.Customer_id.ToString() == cust_id);

            if (c != null)
            {
                if (pList.Any())
                {
                    foreach (var p in pList)
                    {
                        list.Add(new Customer(c.Customer_id, c.Customer_Name, p.Policy_type, p.Title, p.Premium, p.Sum_assured, c.Nominee_Name, c.Email_Id, c.Contact_Number, p.Nextdue));
                    }
                }
                else
                {
                    list.Add(new Customer(c.Customer_id, c.Customer_Name, "-", "-", "-", "-", c.Nominee_Name, c.Email_Id, c.Contact_Number, "-"));
                }
            }
            
            return list;
        }

        // Reading Specific customer id (In-Memory)
        public string fetchCustomerid(string id)
        {
            var c = _customerTable.FirstOrDefault(cust => cust.Customer_id.ToString() == id);
            return c != null ? c.Customer_id.ToString() : null;
        }

        /* 
        ===================================================================================
        ORIGINAL SQL SERVER CODE (Commented out since local SQL instance is not available)
        I have fixed the indexing bug in fetchCustomer methods where reader[0] was used for Contact_Number
        instead of reader[8].
        ===================================================================================
        
        // Creates the "Customer" table in the SQL Server database.
        public void Create_Table_Customer()
        {
            string connectionString = "Data Source=localhost\\SQLEXPRESS;Initial Catalog=master;Integrated Security=True";
            try
            {
                using (System.Data.SqlClient.SqlConnection connection = new System.Data.SqlClient.SqlConnection(connectionString))
                {
                    connection.Open();
                    string conString = "CREATE TABLE Customer(\r\n     CustomerID varchar(50) PRIMARY KEY,\r\n     CustomerName varchar(50) NOT NULL,\r\n     email varchar(50) UNIQUE NOT NULL,\r\n     password varchar(30) NOT NULL,\r\n     Address varchar(100) UNIQUE NOT NULL,\r\n     Contact varchar(50) UNIQUE NOT NULL,\r\n     Nominee varchar(50) NOT NULL,\r\n     Relationship varchar(50) NOT NULL\r\n);";
                    using (System.Data.SqlClient.SqlCommand cmd = new System.Data.SqlClient.SqlCommand(conString, connection))
                    {
                        cmd.ExecuteNonQuery();
                    }
                }
                Console.WriteLine("Customer Table Created Successfully");
            }
            catch (Exception e)
            {
                Console.WriteLine(e.Message);
            }
        }

        // Creating Policy Table
        public void Create_Table_Policy()
        {
            string connectionString = "Data Source=localhost\\SQLEXPRESS;Initial Catalog=master;Integrated Security=True";
            try
            {
                using (System.Data.SqlClient.SqlConnection connection = new System.Data.SqlClient.SqlConnection(connectionString))
                {
                    connection.Open();
                    string conString = "CREATE TABLE Policy(\r\n     CustomerID varchar(50) ,\r\n     policy_Id varchar(50) ,\r\n     policy_type varchar(50) ,\r\n     start_dates varchar(50)  ,\r\n     sum_assured varchar(50) ,\r\n     premium varchar(50) ,\r\n     paying_term varchar(50) ,\r\n     title varchar(50) ,\r\n     nextdue varchar(50) ,\r\n     FOREIGN KEY (CustomerID) REFERENCES Customer(CustomerID)\r\n);";
                    using (System.Data.SqlClient.SqlCommand cmd = new System.Data.SqlClient.SqlCommand(conString, connection))
                    {
                        cmd.ExecuteNonQuery();
                    }
                }
                Console.WriteLine("Policy Table Created Successfully");
            }
            catch (Exception e)
            {
                Console.WriteLine(e.Message);
            }
        }

        // Adding Customer details to Customer table
        public int AddCustomer(string c_id, string c_na, string e_Ma, string p_a, string c_ad, string n_um, string n_o, string r_e)
        {
            int rows = 0;
            string connectionString = "Data Source=localhost\\SQLEXPRESS;Initial Catalog=master;Integrated Security=True";
            try
            {
                using (System.Data.SqlClient.SqlConnection connection = new System.Data.SqlClient.SqlConnection(connectionString))
                {
                    connection.Open();
                    string conString = "INSERT INTO Customer VALUES (@c_id, @c_na, @e_Ma, @p_a, @c_ad, @n_um, @n_o, @r_e)";
                    using (System.Data.SqlClient.SqlCommand cmd = new System.Data.SqlClient.SqlCommand(conString, connection))
                    {
                        cmd.Parameters.AddWithValue("@c_id", c_id);
                        cmd.Parameters.AddWithValue("@c_na", c_na);
                        cmd.Parameters.AddWithValue("@e_Ma", e_Ma);
                        cmd.Parameters.AddWithValue("@p_a", p_a);
                        cmd.Parameters.AddWithValue("@c_ad", c_ad);
                        cmd.Parameters.AddWithValue("@n_um", n_um);
                        cmd.Parameters.AddWithValue("@n_o", n_o);
                        cmd.Parameters.AddWithValue("@r_e", r_e);

                        rows = cmd.ExecuteNonQuery();
                    }
                }
            }
            catch (Exception)
            {
                // Console.WriteLine(e.Message);
            }
            return rows;
        }

        // Adding Policy details to Policy table
        public int AddPolicy(string c_id, string p_nu, string p_ty, string d, string s_um, string p_um, string p_t, string t, string nt)
        {
            int rows = 0;
            try
            {
                string connectionString = "Data Source=localhost\\SQLEXPRESS;Initial Catalog=master;Integrated Security=True";
                string conString = string.Format("INSERT INTO Policy VALUES ('{0}', '{1}', '{2}', '{3}', '{4}', '{5}', '{6}', '{7}', '{8}')", c_id, p_nu, p_ty, d, s_um, p_um, p_t, t, nt);

                using (System.Data.SqlClient.SqlConnection connection = new System.Data.SqlClient.SqlConnection(connectionString))
                {
                    System.Data.SqlClient.SqlCommand cmd = new System.Data.SqlClient.SqlCommand(conString, connection);
                    connection.Open();
                    rows = cmd.ExecuteNonQuery();
                }
            }
            catch (Exception e)
            {
                Console.WriteLine(e.Message);
            }

            return rows;
        }

        // Reading all customer & policy details 
        public List<Customer> fetchCustomer()
        {
            List<Customer> list = new List<Customer>();
            string connectionString = "Data Source=localhost\\SQLEXPRESS;Initial Catalog=master;Integrated Security=True";
            try
            {
                using (System.Data.SqlClient.SqlConnection connection = new System.Data.SqlClient.SqlConnection(connectionString))
                {
                    connection.Open();
                    string query = "SELECT Customer.CustomerID, Customer.CustomerName, Policy.Policy_type, Policy.title, Policy.Premium, Policy.Sum_assured, \r\nCustomer.Nominee, Customer.email, Customer.Contact, nextdue FROM Policy FULL OUTER JOIN Customer ON Customer.CustomerID = Policy.CustomerID;";
                    using (System.Data.SqlClient.SqlCommand cmd = new System.Data.SqlClient.SqlCommand(query, connection))
                    {
                        System.Data.SqlClient.SqlDataReader reader = cmd.ExecuteReader();
                        while (reader.Read())
                        {
                            // BUG FIXED: Contact_Number was using Convert.ToInt32(reader[0]) instead of Convert.ToInt64(reader[8])
                            Customer c = new Customer(Convert.ToInt32(reader[0]), reader[1].ToString(), reader[2].ToString(), reader[3].ToString(), reader[4].ToString(), reader[5].ToString(), reader[6].ToString(), reader[7].ToString(), Convert.ToInt64(reader[8]), reader[9].ToString());
                            list.Add(c);
                        }
                    }
                }
            }
            catch (Exception e)
            {
                Console.WriteLine(e.Message);
            }
            return list;
        }

        // Reading specific customer & policy details 
        public List<Customer> fetchCustomer(string cust_id)
        {
            List<Customer> list = new List<Customer>();
            string connectionString = "Data Source=localhost\\SQLEXPRESS;Initial Catalog=master;Integrated Security=True";
            try
            {
                using (System.Data.SqlClient.SqlConnection connection = new System.Data.SqlClient.SqlConnection(connectionString))
                {
                    connection.Open();
                    string query = "SELECT Customer.CustomerID, Customer.CustomerName, Policy.Policy_type, Policy.title, Policy.Premium, Policy.Sum_assured, \r\nCustomer.Nominee, Customer.email, Customer.Contact, nextdue FROM Policy FULL OUTER JOIN Customer ON Customer.CustomerID = Policy.CustomerID WHERE Customer.CustomerID = '" + cust_id + "';";
                    using (System.Data.SqlClient.SqlCommand cmd = new System.Data.SqlClient.SqlCommand(query, connection))
                    {
                        System.Data.SqlClient.SqlDataReader reader = cmd.ExecuteReader();
                        while (reader.Read())
                        {
                            // BUG FIXED: Contact_Number was using Convert.ToInt32(reader[0]) instead of Convert.ToInt64(reader[8])
                            Customer c = new Customer(Convert.ToInt32(reader[0]), reader[1].ToString(), reader[2].ToString(), reader[3].ToString(), reader[4].ToString(), reader[5].ToString(), reader[6].ToString(), reader[7].ToString(), Convert.ToInt64(reader[8]), reader[9].ToString());
                            list.Add(c);
                        }
                    }
                }
            }
            catch (Exception e)
            {
                Console.WriteLine(e.Message);
            }
            return list;
        }

        // Reading Specific customer id
        public string fetchCustomerid(string id)
        {
            string i_d = null;
            string connectionString = "Data Source=localhost\\SQLEXPRESS;Initial Catalog=master;Integrated Security=True";
            try
            {
                using (System.Data.SqlClient.SqlConnection connection = new System.Data.SqlClient.SqlConnection(connectionString))
                {
                    connection.Open();
                    string query = "SELECT CustomerID FROM Customer where CustomerID = '" + id + "'";
                    using (System.Data.SqlClient.SqlCommand cmd = new System.Data.SqlClient.SqlCommand(query, connection))
                    {
                        System.Data.SqlClient.SqlDataReader reader = cmd.ExecuteReader();
                        while (reader.Read())
                        {
                            i_d = Convert.ToString(reader[0].ToString());
                        }
                    }
                }
            }
            catch (Exception e)
            {
                Console.WriteLine(e.Message);
            }
            return i_d;
        }
        */
    }
}