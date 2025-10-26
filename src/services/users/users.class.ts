import { Service, SequelizeServiceOptions } from 'feathers-sequelize';
import { Application } from '../../declarations';
import { Id, Paginated, Params, Query } from '@feathersjs/feathers';
import { Users as users } from '../../models/users.model';
import { Direcciones } from '../../models/direcciones.model';
import { DatosPersonales } from '../../models/datos-personales.model';
import { Ubicaciones } from '../../models/ubicaciones.model';
import { Roles } from '../../models/roles.model';
import { Equipos } from '../../models/equipos.model';
import { DetallesEquipos } from '../../models/detalles-equipos.model';

interface QueryParams extends Query { }

export interface newUser {
  email: string;
  password: string;
  datosPersonales: DatosPersonales,
  direccion: Direcciones,
  ubicacion: Ubicaciones,
  rolId: number
}

export class Users extends Service {
  //eslint-disable-next-line @typescript-eslint/no-unused-vars
  constructor(options: Partial<SequelizeServiceOptions>, app: Application) {
    super(options);
  }
  async get(id: Id, params: Params): Promise<any> {
    const { query }: QueryParams = params;
    const { mode } = query;
    switch (mode) {
      case "login":
        const getLogin = users.findOne({
          where: {
            id: id
          },
          include: [
            { model: Roles, as: "rol" },
            {
              model: Equipos, as: "equipos", include: [
                { model: DetallesEquipos, as: "detallesEquipo" }
              ]
            }
          ]
        });
        return getLogin;
      default:
        break;
    }
  }
  async find(params: Params): Promise<any> {
    const { query }: QueryParams = params;
    const { mode } = query;
    switch (mode) {
      case "receptoresGlobales":
        const receptores = await users.findAll({
          where: {
            rolId: 2
          },
          include: [
            {
              model: DatosPersonales, as: "datosPersonales", include: [
                {
                  model: Direcciones, as: "direccion", include: [
                    {model: Ubicaciones, as: "ubicacion"}
                  ]
                }
              ]
            }
          ]
        });
        return {
          data: receptores,
          method: mode,
        }
      default:
        break;
    }
  }
  async create(data: Partial<newUser>, params: Params): Promise<any> {
    const { query }: QueryParams = params;
    const { mode } = query;
    switch (mode) {
      case "newUser":
        const newUser = users.create({
          email: data.email,
          rolId: data.rolId,
          password: data.password,
          datosPersonales: data.datosPersonales,
          direccion: data.direccion
        }, {
          include: [
            {
              model: DatosPersonales, as: "datosPersonales", include: [
                { model: Direcciones, as: "direccion" }
              ]
            }
          ]
        });
        return newUser;
      case "newReceptor":
        const newReceptor = users.create({
          rolId: data.rolId,
          email: data.email,
          password: data.password,
          datosPersonales: data.datosPersonales,
          direccion: data.direccion,
          ubicacion: data.ubicacion
        }, {
          include: [
            {
              model: DatosPersonales, as: "datosPersonales", include: [
                {
                  model: Direcciones, as: "direccion", include: [
                    { model: Ubicaciones, as: "ubicacion" }
                  ]
                }
              ]
            }
          ]
        });
        return newReceptor;
        break;

      default:
        break;
    }
  }
}
