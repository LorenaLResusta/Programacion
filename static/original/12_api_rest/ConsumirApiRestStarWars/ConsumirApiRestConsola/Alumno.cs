using System;
using System.Collections.Generic;
using System.Text;

namespace ConsumirApiRestConsola
{
    class Alumno
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Apellidos { get; set; }
        public string Curso {get;set;}
        public string Grupo { get; set; }
        public int Nota { get; set; }

        public Alumno()
        {
        }

        public Alumno(int id, string nombre, string apellidos, string curso, string grupo, int nota)
        {
            Id = id;
            Nombre = nombre;
            Apellidos = apellidos;
            Curso = curso;
            Grupo = grupo;
            Nota = nota;
        }
    }
}
