using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace MvcAcademia.Models
{
    public class MatriculasViewModel
    {
        public List<Alumno> Alumnos { get; set; }
        public List<Curso> Cursos  { get; set; }
        public string alumnosSearch { get; set; }
        public string cursosSearch { get; set; }
        public Alumno alumno { get; set; }
        public Curso curso { get; set; }
    }
}
