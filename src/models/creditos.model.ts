// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Materiales } from './materiales.model';
import { f } from 'genkit/lib/index-oOKwwZT5';

export class Creditos extends Model {
  public cantidad!: number;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const creditos = Creditos.init({
    cantidad: {
      type: DataTypes.STRING,
      allowNull: false
    }
  }, {
    sequelize: sequelizeClient,
    tableName: 'creditos',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (creditos as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    creditos.hasMany(Materiales, { foreignKey: "creditoId", as: "materiales" })
    creditos.sync({ alter: true })
  };

  return creditos;
}
