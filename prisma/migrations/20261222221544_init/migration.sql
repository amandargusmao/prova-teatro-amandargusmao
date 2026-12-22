-- CreateTable
CREATE TABLE "teatros" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "cidade" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "espetaculos" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "titulo" TEXT NOT NULL,
    "data" TEXT NOT NULL,
    "lotacao" INTEGER NOT NULL,
    "teatro_id" INTEGER NOT NULL,
    CONSTRAINT "espetaculos_teatro_id_fkey" FOREIGN KEY ("teatro_id") REFERENCES "teatros" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "espectadores" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "nome" TEXT NOT NULL,
    "email" TEXT NOT NULL
);

-- CreateTable
CREATE TABLE "bilhetes" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "espectador_id" INTEGER NOT NULL,
    "espetaculo_id" INTEGER NOT NULL,
    CONSTRAINT "bilhetes_espectador_id_fkey" FOREIGN KEY ("espectador_id") REFERENCES "espectadores" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "bilhetes_espetaculo_id_fkey" FOREIGN KEY ("espetaculo_id") REFERENCES "espetaculos" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "espectadores_email_key" ON "espectadores"("email");

-- CreateIndex
CREATE UNIQUE INDEX "bilhetes_espectador_id_espetaculo_id_key" ON "bilhetes"("espectador_id", "espetaculo_id");
