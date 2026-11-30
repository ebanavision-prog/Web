-- AlterTable
ALTER TABLE `VocesSettings` ADD COLUMN `showHistoriaSection` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `showMisionSection` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `showPresenterSection` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `showReasonsSection` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `showStepsSection` BOOLEAN NOT NULL DEFAULT true;
