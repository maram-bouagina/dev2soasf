import { Routes } from '@angular/router';
import { LivresComponent } from './livres/livres.component';
import { UserProfileComponent } from './user-profile/user-profile.component';
import { canActivateAuthRole } from './guards/auth-role.guard';
import { ForbiddenComponent } from './forbidden/forbidden.component';

export const routes: Routes = [
  {path: "livres",  
    component : LivresComponent,  
    canActivate: [canActivateAuthRole],     
    data: { role: 'ADMIN' } 
    }, 
     

    {path: 'profile', 
    component: UserProfileComponent 
   }, 
    { path: 'forbidden', component: ForbiddenComponent } 

];
