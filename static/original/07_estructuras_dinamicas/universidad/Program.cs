public class Universidad
{
    public string Nombre { get; set; }
    public Facultad[] Facultades { get; set; }
    public Universidad(string nombre, Facultad[] facultades)
    {
        this.Nombre = nombre;
        this.Facultades = facultades;
        for (int i = 0; i < 10; i++)
            facultades[i] = new Facultad("politecnica", this.Nombre);
    }
}
public class Facultad
{
   string nombre;
   string Universidad  { get; set; }

    public Facultad(string nombre, String  u)
    {
        this.nombre = nombre;
        this.Universidad = u;

    }
}
class Program
{

    public static void Main()
    {

        Facultad[] facultades = new Facultad[10];
        Universidad u = new Universidad("Alicante", facultades);




    }
}