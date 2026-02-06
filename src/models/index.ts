import sequelize from '../config/database';
import { Sequelize } from 'sequelize';

import UserModel from './user.model';
import LoanModel from './loan.model';

const User = UserModel(sequelize);
const Loan = LoanModel(sequelize);

// associations
User.hasMany(Loan, { foreignKey: 'user_id' });
Loan.belongsTo(User, { foreignKey: 'user_id' });

const db = {
  sequelize,
  Sequelize,
  User,
  Loan,
};

export default db;
