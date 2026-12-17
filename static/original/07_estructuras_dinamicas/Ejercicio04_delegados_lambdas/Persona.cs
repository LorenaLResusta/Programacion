using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Ejercicio4_lambdas
{
    internal class Persona
    {
        public string Nombre { get; set; }
        public string Apellidos { get; set; }
        public string Dni {  get; set; }    

        public Persona(string nombre, string apellidos, string dni) { 
            this.Nombre = nombre;
            this.Apellidos = apellidos;
            this.Dni = dni;
        }
        public override string ToString()
        {
            return this.Nombre+";"+this.Apellidos+";"+this.Dni;
        }
    }
}
