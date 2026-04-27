package com.universidad.controller;

import com.universidad.model.Articulo;
import com.universidad.repository.ArticuloRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
public class ArticuloController {

    @Autowired
    private ArticuloRepository repository;

    // AGREGAMOS ESTE MAPE PROPIO PARA EL INICIO (index.html)
    @GetMapping("/")
    public String inicio() {
        return "index"; // Esto buscará index.html en templates
    }

    @GetMapping("/articulos")
    public String listar(Model model) {
        List<Articulo> lista = repository.findAll();
        model.addAttribute("articulos", lista);
        return "articulos"; // Esto buscará articulos.html en templates
    }

    @GetMapping("/contacto")
    public String contacto() {
        return "contacto"; // Esto buscará contacto.html en templates
    }

    @PostMapping("/articulos/calificar")
    @ResponseBody
    public String calificar(@RequestParam Long id, @RequestParam int estrellas) {
        return repository.findById(id).map(art -> {
            art.setCalificacion(estrellas);
            repository.save(art);
            return "Voto de " + estrellas + " estrellas guardado para: " + art.getTitulo();
        }).orElse("Error: Artículo no encontrado");
    }
}