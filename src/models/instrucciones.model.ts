// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Materiales } from './materiales.model';
import { f } from 'genkit/lib/index-oOKwwZT5';

export class Instrucciones extends Model {
  public name!: string;
  public descripcion!: string;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const instrucciones = Instrucciones.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    descripcion: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'instrucciones',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (instrucciones as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    instrucciones.belongsTo(Materiales, { foreignKey: "instruccionesId", as: "materiales" });
    instrucciones.sync({ alter: true });
  };

  return instrucciones;
}
