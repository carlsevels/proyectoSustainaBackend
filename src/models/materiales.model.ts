// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { TiposMateriales } from './tipos-materiales.model';
import { Instrucciones } from './instrucciones.model';
import { f } from 'genkit/lib/index-oOKwwZT5';
import { Cantidades } from './cantidades.model';
import { Creditos } from './creditos.model';
import { Puntos } from './puntos.model';
import { Users } from './users.model';

export class Materiales extends Model { }

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const materiales = Materiales.init({

  }, {
    sequelize: sequelizeClient,
    tableName: 'materiales',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (materiales as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    materiales.belongsTo(TiposMateriales, { foreignKey: "tipoMaterialId", as: "tipoMaterial" });
    materiales.hasMany(Instrucciones, { foreignKey: "instruccionesId", as: "instrucciones" });
    materiales.belongsTo(Cantidades, { foreignKey: "cantidadId", as: "cantidad" });
    materiales.belongsTo(Puntos, { foreignKey: "puntosId", as: "puntos" });
    materiales.belongsTo(Creditos, { foreignKey: "creditoId", as: "creditos" });
    materiales.belongsTo(Users, { foreignKey: "userId", as: "user" })
    materiales.sync({ alter: true });
  };

  return materiales;
}
