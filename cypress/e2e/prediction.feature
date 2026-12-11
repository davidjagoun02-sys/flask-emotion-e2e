Feature: Prédiction par fréquence cardiaque

  Background:
    Given j'ouvre la page d'accueil

  Scenario: Chargement normal de la page
    Then je vois le champ de saisie de la fréquence cardiaque
    And je vois le sélecteur de modèle
    And je vois le bouton d'analyse

  Scenario: Prédiction avec une fréquence valide
    When je saisis la fréquence cardiaque "75"
    And je clique sur le bouton d'analyse
    Then je vois le pourcentage de confiance

  Scenario: Vérification de l'historique
    When je saisis la fréquence cardiaque "88"
    And je clique sur le bouton d'analyse
    Then l'historique contient au moins un enregistrement