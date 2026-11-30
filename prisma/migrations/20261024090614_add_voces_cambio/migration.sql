-- CreateTable
CREATE TABLE `VocesGuest` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `role` VARCHAR(191) NOT NULL,
    `topic` VARCHAR(191) NULL,
    `photoUrl` VARCHAR(191) NULL,
    `episodeUrl` VARCHAR(191) NULL,
    `sortOrder` INTEGER NOT NULL DEFAULT 0,
    `published` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `VocesLead` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `name` VARCHAR(191) NOT NULL,
    `organization` VARCHAR(191) NULL,
    `role` VARCHAR(191) NULL,
    `contact` VARCHAR(191) NOT NULL,
    `message` TEXT NULL,
    `status` ENUM('NUEVO', 'CONTACTADO') NOT NULL DEFAULT 'NUEVO',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `VocesSettings` (
    `id` INTEGER NOT NULL DEFAULT 1,
    `whatsappNumber` VARCHAR(191) NULL,
    `contactEmail` VARCHAR(191) NULL,
    `originVideoYoutubeId` VARCHAR(191) NULL,
    `headerVideoYoutubeId` VARCHAR(191) NULL,
    `presenterName` VARCHAR(191) NULL,
    `presenterBio` TEXT NULL,
    `presenterPhotoUrl` VARCHAR(191) NULL,
    `presenterVideoYoutubeId` VARCHAR(191) NULL,
    `instagramUrl` VARCHAR(191) NULL,
    `youtubeUrl` VARCHAR(191) NULL,
    `updatedAt` DATETIME(3) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
