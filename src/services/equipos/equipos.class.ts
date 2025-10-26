import { Service, SequelizeServiceOptions } from 'feathers-sequelize';
import { Application } from '../../declarations';
import { Id, Params, Query } from '@feathersjs/feathers';
import { Equipos as equipos } from '../../models/equipos.model';
import { DetallesEquipos } from '../../models/detalles-equipos.model';

interface QueryParams extends Query { }

export class Equipos extends Service {
  //eslint-disable-next-line @typescript-eslint/no-unused-vars
  constructor(options: Partial<SequelizeServiceOptions>, app: Application) {
    super(options);
  }
  async find(params: Params): Promise<any> {
    const { query }: QueryParams = params;
    const { mode, equipoId } = query;
  
    switch (mode) {
      case "positions":
        const positions = await equipos.findAll({
          include: [
            { model: DetallesEquipos, as: "detallesEquipo" }
          ],
          order: [
            [{ model: DetallesEquipos, as: "detallesEquipo" }, 'puntos', 'DESC']
          ]
        });
  
        const positionsOrder = positions.map((equipo, index) => ({
          posicion: index + 1,
          ...equipo.dataValues
        }));
  
        // Buscar la posición del equipo específico
        const miEquipo = positionsOrder.find(
          (equipo) => equipo.id === Number(equipoId) // asegúrate de que los tipos coincidan
        );
  
        return {
          ranking: positionsOrder,    // todo el ranking
          miPosicion: miEquipo?.posicion || null, // posición de este equipo
          method: mode
        };
  
      default:
        return [];
    }
  }
  
}
