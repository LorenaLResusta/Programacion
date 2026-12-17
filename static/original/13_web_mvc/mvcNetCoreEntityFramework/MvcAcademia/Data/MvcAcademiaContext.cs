using Microsoft.EntityFrameworkCore;
using MvcAcademia.Models;

namespace MvcAcademia.Data
{
    public class MvcAcademiaContext : DbContext
    {
        public MvcAcademiaContext(DbContextOptions<MvcAcademiaContext> options)
            : base(options)
        {
        }

        public DbSet<Movie> Movie { get; set; }
        public DbSet<Alumno> Alumno { get; set; }
        public DbSet<Curso> Curso { get; set; }
        public DbSet<Matricula> Matricula { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            //Configure domain classes using modelBuilder here   
            //modelBuilder.Entity<Matricula>().Property(c => c.IdAlumno).HasColumnName("id_alumno");
            //modelBuilder.Entity<Matricula>().Property(c => c.IdCurso).HasColumnName("id_curso");
            
            //modelBuilder.Entity<Matricula>().HasKey(o => new { o.Alumnoid, o.Cursoid});

            modelBuilder.Entity<Matricula>(entity =>
            {
                entity.HasKey(o => new { o.Alumnoid, o.Cursoid });

                //entity.ToTable("alumnos");
               // entity.ToTable("cursos");
                //entity.Property(e => e.BId).HasColumnName("bId");

                //entity.Property(e => e.Breed1).IsRequired().HasMaxLength(50).HasColumnName("Breed");

            });
        }


    }
}