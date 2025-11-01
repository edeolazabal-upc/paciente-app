import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatCardModule } from '@angular/material/card';
import { PacienteService } from '../../service/paciente.service';

export interface Paciente {
  id: number;
  nombre: string;
  genero: string;
  fechaNacimiento: string;
  diagnostico: string;
}

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [
    CommonModule, 
    MatTableModule, 
    MatPaginatorModule, 
    MatCardModule
  ],
  templateUrl: './pacientes.component.html',
  styleUrls: ['./pacientes.component.css']
})
export class PacientesComponent implements OnInit {
  displayedColumns: string[] = ['id', 'nombre', 'genero', 'fechaNacimiento', 'diagnostico'];
  dataSource = new MatTableDataSource<Paciente>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private pacienteService: PacienteService) {}

  ngOnInit(): void {
    this.pacienteService.getPacientes().subscribe({
      next: (data) => {
        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
      },
      error: (err) => console.error('Error al obtener pacientes', err)
    });
  }
}
