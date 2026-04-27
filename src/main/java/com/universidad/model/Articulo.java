package com.universidad.model;

import jakarta.persistence.*;

@Entity
public class Articulo {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String titulo;
    private String resumen;
    private String archivoPdf;
    
    private Integer calificacion = 0; 

    public Articulo() {}

    // Getters
    public Long getId() { return id; }
    public String getTitulo() { return titulo; }
    public String getResumen() { return resumen; }
    public String getArchivoPdf() { return archivoPdf; }
    
    public Integer getCalificacion() {
        if (this.calificacion == null) {
            return 0;
        }
        return calificacion;
    }

    // Setters
    public void setId(Long id) { this.id = id; }
    public void setTitulo(String titulo) { this.titulo = titulo; }
    public void setResumen(String resumen) { this.resumen = resumen; }
    public void setArchivoPdf(String archivoPdf) { this.archivoPdf = archivoPdf; }
    
    // CAMBIO AQUÍ: Usa Integer con "I" mayúscula
    public void setCalificacion(Integer calificacion) { 
        this.calificacion = calificacion; 
    }
}