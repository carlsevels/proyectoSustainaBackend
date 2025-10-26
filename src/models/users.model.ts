// See https://sequelize.org/master/manual/model-basics.html
// for more of what you can do here.
import { Sequelize, DataTypes, Model } from 'sequelize';
import { Application } from '../declarations';
import { HookReturn } from 'sequelize/types/hooks';
import { DatosPersonales } from './datos-personales.model';
import { Roles } from './roles.model';
import { RolesEquipos } from './roles-equipos.model';
import { Equipos } from './equipos.model';
import { EquiposUsers } from './equipos-users.model';
import { Materiales } from './materiales.model';
import { f } from 'genkit/lib/index-oOKwwZT5';

export class Users extends Model {
  public email!: string;
  public password!: string;
}

export default function (app: Application): typeof Model {
  const sequelizeClient: Sequelize = app.get('sequelizeClient');
  const users = Users.init({

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },


  }, {
    sequelize: sequelizeClient,
    tableName: 'users',
    hooks: {
      beforeCount(options: any): HookReturn {
        options.raw = true;
      }
    }
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  (users as any).associate = function (models: any): void {
    // Define associations here
    // See https://sequelize.org/master/manual/assocs.html
    users.belongsTo(DatosPersonales, { foreignKey: "datosPersonalesId", as: "datosPersonales" });
    users.belongsTo(Roles, {foreignKey: "rolId", as: "rol"});
    users.belongsTo(RolesEquipos, {foreignKey: "rolEquipoId", as: "rolEquipo"});
    users.belongsTo(Equipos, {foreignKey: "equipoId", as: "equipos"});

    users.hasOne(EquiposUsers, {foreignKey: "userId", as: "equiposUsers"});
    users.hasOne(Materiales, {foreignKey: "userId", as: "materiales"})
    users.sync({ alter: true });
  };

  return users;
}
