import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { ApiService } from '../../services/api.service';
import { Personaje, RespuestaApi } from '../../interfaces/personaje.interface';
import { TarjetaComponent } from '../tarjeta/tarjeta.component';

@Component({
  selector: 'app-lista',
  imports: [TarjetaComponent],
  templateUrl: './lista.component.html',
  styleUrl: './lista.component.css'
})
export class ListaComponent implements OnInit {
  private api = inject(ApiService);

  // Signals base
  personajes = signal<Personaje[]>([]);
  cargando = signal<boolean>(true);
  error = signal<string | null>(null);

  // Signals para paginación
  pagina = signal<number>(1);
  info = signal<RespuestaApi['info'] | null>(null);

  // Signals para buscador
  filtro = signal<string>('');
  personajesFiltrados = computed(() => {
    const texto = this.filtro().toLowerCase();
    return this.personajes().filter(p => p.name.toLowerCase().includes(texto));
  });

  ngOnInit(): void {
    this.cargar(this.pagina());
  }

  cargar(pagina: number): void {
    this.cargando.set(true);
    this.error.set(null);
    
    this.api.getAll(pagina).subscribe({
      next: (res) => {
        this.personajes.set(res.results);
        this.info.set(res.info);
        this.pagina.set(pagina);
        this.filtro.set(''); // Limpiar buscador al cambiar de página
        this.cargando.set(false);
      },
      error: (err) => {
        this.error.set(err.message);
        this.cargando.set(false);
      }
    });
  }
}