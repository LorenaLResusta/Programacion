using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.EntityFrameworkCore;
using MvcAcademia.Data;
using MvcAcademia.Models;

namespace MvcAcademia.Controllers
{
    public class MatriculasController : Controller
    {
        private readonly MvcAcademiaContext _context;

        public MatriculasController(MvcAcademiaContext context)
        {
            _context = context;
        }
        // GET: Matriculas
        public async Task<IActionResult> Index_prova(string alumnosSearch, string cursosSearch)
        {
            ViewBag.Message = "hola nen1";
            ViewBag.Saludo = "hola nen2";
            ViewBag.LoQueMeDonaLaGana = "kk pati";
            // Use LINQ to get list of genres.
            var cursos = from m in _context.Curso
                         select m;

            var alumnos = from m in _context.Alumno
                         select m;

            if (!string.IsNullOrEmpty(alumnosSearch))
            {
                alumnos = alumnos.Where(s => s.Nombre.Contains(alumnosSearch));
            }

            if (!string.IsNullOrEmpty(cursosSearch))
            {
                cursos = cursos.Where(x => x.Titulo.Contains(cursosSearch));
            }

            var matriculasVM = new MatriculasViewModel
            {
                Alumnos = await alumnos.ToListAsync(),
                Cursos = await cursos.ToListAsync()
            };

            return View(matriculasVM);
        }
        // GET: Matriculas
        public async Task<IActionResult> Index()
        {
            return View(await _context.Matricula.ToListAsync());
        }

        // GET: Matriculas/Details/5
        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var matricula = await _context.Matricula
                .FirstOrDefaultAsync(m => m.Alumnoid == id);
            if (matricula == null)
            {
                return NotFound();
            }

            return View(matricula);
        }

        // GET: Matriculas/Create
        public IActionResult Create()
        {
            return View();
        }

        // POST: Matriculas/Create
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("Alumnoid,Cursoid")] Matricula matricula)
        {
            if (ModelState.IsValid)
            {
                _context.Add(matricula);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(matricula);
        }

        // GET: Matriculas/Edit/5
        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var matricula = await _context.Matricula.FindAsync(id);
            if (matricula == null)
            {
                return NotFound();
            }
            return View(matricula);
        }

        // POST: Matriculas/Edit/5
        // To protect from overposting attacks, enable the specific properties you want to bind to.
        // For more details, see http://go.microsoft.com/fwlink/?LinkId=317598.
        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int id, [Bind("Alumnoid,Cursoid")] Matricula matricula)
        {
            if (id != matricula.Alumnoid)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    _context.Update(matricula);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!MatriculaExists(matricula.Alumnoid))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(matricula);
        }

        // GET: Matriculas/Delete/5
        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var matricula = await _context.Matricula
                .FirstOrDefaultAsync(m => m.Alumnoid == id);
            if (matricula == null)
            {
                return NotFound();
            }

            return View(matricula);
        }

        // POST: Matriculas/Delete/5
        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int id)
        {
            var matricula = await _context.Matricula.FindAsync(id);
            _context.Matricula.Remove(matricula);
            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        private bool MatriculaExists(int id)
        {
            return _context.Matricula.Any(e => e.Alumnoid == id);
        }
    }
}
