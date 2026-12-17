using Linq_01;
using System;

class Program
{
    public static void Main()
    {
        Libro[] arrayLibros = new Libro[5];
        arrayLibros[0] = new Libro(1, "Poeta en NY", "Federico García Lorca");
        arrayLibros[1] = new Libro(2, "Los asesinos", "S. Posteguillo");
        arrayLibros[2] = new Libro(3, "circo máximo", "S. Posteguillo");
        arrayLibros[3] = new Libro(4, "Frankenstein", "S. Posteguillo");
        arrayLibros[4] = new Libro(5, "El origen perdido", "Matilde Asensi");

        BuscarPorAutor(arrayLibros, "");
        AgruparPorAutor(arrayLibros);


    }
    public static void BuscarPorAutor(Libro[] arrayLibros, string autor)
    {
        Console.WriteLine("\nLibros de " + autor+"\n");
        arrayLibros.Where(a => a.Autor.ToLower().Contains(autor.ToLower())).
            ToList().ForEach(x=>Console.WriteLine(x));
        
    }
    public static void AgruparPorAutor(Libro[] arrayLibros)
    {
        var agrupacion = arrayLibros.GroupBy(a => a.Autor);

        Console.WriteLine("\nLibros agrupados por el autor\n");
        foreach (var autorLibro in agrupacion)
        {
            Console.WriteLine("Autor: "+autorLibro.Key);
            foreach (var libro in autorLibro)
            {
                Console.WriteLine(libro.Titulo);
            }
        }
    } 

}