module.exports = (sequelize, DataTypes) => {
    const Genre = sequelize.define("Genre", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        nama: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        deskripsi: {
            type: DataTypes.STRING,
            allowNull: false
        }
    }, {
        tableName: "genre",
        timestamps: true
    });

    Genre.associate = (models) => {
        Genre.belongsToMany(models.Komik, {
            through: "komik_genre",
            foreignKey: "genre_id",
            otherKey: "komik_id",
            as: "komik"
        });
    };

    return Genre;
};