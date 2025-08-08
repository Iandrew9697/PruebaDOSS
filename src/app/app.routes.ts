import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { CrearCursoComponent } from './pages/crear-curso/crear-curso.component';
import { ListaCursosComponent } from './pages/lista-cursos/lista-cursos.component';
import { RegistrarseComponent } from './pages/registrarse/registrarse.component';
import { AuthGuard } from './guards/auth-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegistrarseComponent },
    { path: 'cursos', component: ListaCursosComponent, canActivate: [AuthGuard] },
    { path: 'crear-curso', component: CrearCursoComponent, canActivate: [AuthGuard] },
    { path: '**', redirectTo: 'login' }
];