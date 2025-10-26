import { Application } from '../declarations';
import users from './users/users.service';
import datosPersonales from './datos-personales/datos-personales.service';
import direcciones from './direcciones/direcciones.service';
import ubicaciones from './ubicaciones/ubicaciones.service';
import roles from './roles/roles.service';
import rolesEquipos from './roles-equipos/roles-equipos.service';
import equipos from './equipos/equipos.service';
import detallesEquipos from './detalles-equipos/detalles-equipos.service';
import equiposUsers from './equipos-users/equipos-users.service';
import status from './status/status.service';
import materiales from './materiales/materiales.service';
import tiposMateriales from './tipos-materiales/tipos-materiales.service';
import creditos from './creditos/creditos.service';
import puntos from './puntos/puntos.service';
import cantidades from './cantidades/cantidades.service';
import instrucciones from './instrucciones/instrucciones.service';
import unidades from './unidades/unidades.service';
// Don't remove this comment. It's needed to format import lines nicely.

export default function (app: Application): void {
  app.configure(users);
  app.configure(datosPersonales);
  app.configure(direcciones);
  app.configure(ubicaciones);
  app.configure(roles);
  app.configure(rolesEquipos);
  app.configure(equipos);
  app.configure(detallesEquipos);
  app.configure(equiposUsers);
  app.configure(status);
  app.configure(materiales);
  app.configure(tiposMateriales);
  app.configure(creditos);
  app.configure(puntos);
  app.configure(cantidades);
  app.configure(instrucciones);
  app.configure(unidades);
}
