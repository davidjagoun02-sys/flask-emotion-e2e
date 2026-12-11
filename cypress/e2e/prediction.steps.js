import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import PredictionPage from "../pages/PredictionPage";

Given("j'ouvre la page d'accueil", () => {
  PredictionPage.visit();
});

Then("je vois le champ de saisie de la fréquence cardiaque", () => {
  PredictionPage.getHeartRateInput().should('be.visible');
});

Then("je vois le sélecteur de modèle", () => {
  PredictionPage.getModelSelect().should('be.visible');
});

Then("je vois le bouton d'analyse", () => {
  PredictionPage.getSubmitButton().should('be.visible');
});

When("je saisis la fréquence cardiaque {string}", (value) => {
  PredictionPage.getHeartRateInput().clear().type(value);
});

When("je clique sur le bouton d'analyse", () => {
  PredictionPage.getSubmitButton().click();
});

Then("je vois le pourcentage de confiance", () => {
  PredictionPage.getConfidenceText().should('be.visible');
});

Then("l'historique contient au moins un enregistrement", () => {
  PredictionPage.getHistoryRows().should('have.length.greaterThan', 0);
});