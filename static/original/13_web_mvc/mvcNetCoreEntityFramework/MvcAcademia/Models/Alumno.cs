using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MvcAcademia.Models
{
    [Table("alumnos", Schema = "dbo")]
    public class Alumno
    {
        [Key]
        public int Id { set; get; }
        public string Dni { set; get; }
        public string Nombre { set; get; }
        public string Apellidos { set; get; }
        public string Poblacion { set; get; }
        public string Telefono { set; get; }

        public ICollection<Matricula> matricula { get; set; }

        public Alumno()
        {
        }


        public override string ToString()
        {
            return Id+";"+Dni+";"+Nombre+";"+Apellidos;
        }
    }
}
