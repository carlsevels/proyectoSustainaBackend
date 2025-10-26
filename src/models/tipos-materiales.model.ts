// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { Materiales } from './materiales.model';

export class TiposMateriales extends Model {
  public name!: string;
  public descripcion!: string;

}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const tiposMateriales = TiposMateriales.init({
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
    tableName: 'tipos_materiales',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (tiposMateriales as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    tiposMateriales.hasOne(Materiales, { foreignKey: "tipoMaterialId", as: "material" })
    tiposMateriales.sync({ alter: true });
  };

  return tiposMateriales;
}
