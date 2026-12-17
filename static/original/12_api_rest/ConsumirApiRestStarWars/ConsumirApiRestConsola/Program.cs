using System;
using System.Collections.Generic;
using System.IO;
using System.Net;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace ConsumirApiRestConsola
{
    class Program
    {
        List<People> peoples;
        static void Main(string[] args)
        {
            string op;
            int num;
            do
            {
                Console.WriteLine("1 -> mostrar films");
                Console.WriteLine("2 -> mostrar un film <id>");
                op = Console.ReadLine();
                if (op == "1") GetItems();
                if (op == "2")      {
                    Console.WriteLine("Introduce el id");
                    GetItem(Int32.TryParse(Console.ReadLine(), out num) ? num : 1);
                }
             

            } while (op != "0");
        }
        private static void GetItem(int id)
        {
            var url = $"http://swapi.dev/api/people/{id}/";
            var request = (HttpWebRequest)WebRequest.Create(url);
            request.Method = "GET";
            request.ContentType = "application/json";
            request.Accept = "application/json";

            try
            {
                using (WebResponse response = request.GetResponse())
                {
                    using (Stream strReader = response.GetResponseStream())
                    {
                        if (strReader == null) return;
                        using (StreamReader objReader = new StreamReader(strReader))
                        {
                            string responseBody = objReader.ReadToEnd();
                            People people = JsonSerializer.Deserialize<People>(responseBody);
                            Console.WriteLine(people.name);
                            //Console.WriteLine(responseBody);

                        }
                    }
                }
            }
            catch (WebException ex) { Console.WriteLine(ex.Message); }
        }
       
           
    
        private static void GetItems()
        {
            var url = $"http://swapi.dev/api/people/";
            var request = (HttpWebRequest)WebRequest.Create(url);
            request.Method = "GET";
            request.ContentType = "application/json";
            request.Accept = "application/json";
            try
            {
                using (WebResponse response = request.GetResponse())
                {
                    using (Stream strReader = response.GetResponseStream())
                    {
                        if (strReader == null) return;
                        using (StreamReader objReader = new StreamReader(strReader))
                        {
                            string responseBody = objReader.ReadToEnd();
                           // List<People> people = JsonSerializer.Deserialize<List<People>>(responseBody);
                            //people.ForEach(p => Console.WriteLine(p.name));
                            Console.WriteLine(responseBody);
                        }
                    }
                }
            }
            catch (WebException ex)
            {
                // Handle error
            }
        }

        
    }
}
