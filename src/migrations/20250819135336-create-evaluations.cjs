'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('evaluations', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      firstname: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      lastname: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      departement: {
        type: Sequelize.STRING,
        allowNull: false,
      },
      yearsInCompany: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      scores: {
        type: Sequelize.JSONB,
        allowNull: false,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('evaluations');
  }
};
