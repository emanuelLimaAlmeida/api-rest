module.exports = {
  async up(queryInterface) {
    await queryInterface.renameColumn(
      'users',
      'update_at',
      'updated_at',
    );
  },

  async down(queryInterface) {
    await queryInterface.renameColumn(
      'users',
      'updated_at',
      'update_at',
    );
  },
};
