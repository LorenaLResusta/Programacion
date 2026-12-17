using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MvcAcademia.Models
{
    [Table("cursos", Schema = "dbo")]
    public class Curso
    {
        [Key]
        public int Id { set; get; }
        public int Codigo { set; get; }
        public string Titulo { set; get; }
        [Column("n_plazas")]
        public int NumPlazas { set; get; }
        public int Precio { set; get; }
        [Column("lugar_realizacion")]
        public string LugarRealizacion { set; get; }

        public ICollection<Matricula> matricula { get; set; }

        public Curso()
        {
        }
    }

   

}
