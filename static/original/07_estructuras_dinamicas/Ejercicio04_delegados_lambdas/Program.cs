using Ejercicio4_lambdas;
using System.ComponentModel;
using System.Runtime.Serialization;
using System.Security.Cryptography;

class Program
{
    static List<Persona> personas = new List<Persona>();
    public static void Main()
    {
        personas.Add(new("Juan", "Dicomedes", "12345678"));
        personas.Add(new("Pedro", "Picapiedra", "98765432"));
        personas.Add(new("Manuel", "Díaz", "11111111"));

        Console.WriteLine("Personas sin ordenar:");
        personas.ForEach(x => Console.WriteLine(x));

        Console.WriteLine("Personas ordenadas con un delegado (función anónima):");
        OrdenarConDelegado().ForEach(x => Console.WriteLine(x));

        Console.WriteLine("Personas ordenadas con una función lambda:");
        OrdenarConLambda().ForEach(x => Console.WriteLine(x));

    }

    public static List<Persona> OrdenarConDelegado()
    {
        personas.Sort(delegate (Persona p1, Persona p2) {
            return p1.Apellidos.CompareTo(p2.Apellidos) == 0 ? 
                p1.Nombre.CompareTo(p2.Nombre) : 
                p1.Apellidos.CompareTo(p2.Apellidos);
        });
        return personas;
    }
    public static List<Persona> OrdenarConLambda()
    {
        personas.Sort(( p1,  p2) => {
            return p1.Apellidos.CompareTo(p2.Apellidos) == 0 ? 
                   p1.Nombre.CompareTo(p2.Nombre) : 
                   p1.Apellidos.CompareTo(p2.Apellidos);
        });
        return personas;
    }
}