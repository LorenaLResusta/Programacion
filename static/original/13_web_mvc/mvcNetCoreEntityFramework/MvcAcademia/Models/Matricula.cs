using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MvcAcademia.Models
{
    [Table("matriculas", Schema = "dbo")]
    public class Matricula
    {
        [Key]
        public int Alumnoid { set; get; }
        [Key]
        public int Cursoid { set; get; }

        public ICollection<Alumno> alumnos { get; set; }
        public ICollection<Curso> cursos { get; set; }
       

        public Matricula()
        {
        }

        public Matricula(int idAlumno, int idCurso)
        {
            Alumnoid = idAlumno;
            Cursoid  = idCurso;
        }
    }
}
