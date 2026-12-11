class PredictionPage {
  visit() {
    cy.visit('/');
  }
  getHeartRateInput() {
    return cy.get('input[type="number"]').first();
  }
  getModelSelect() {
    return cy.get('select').first();
  }
  getSubmitButton() {
    return cy.contains('button', /analyser|prédire|submit/i).first();
  }
  getConfidenceText() {
    return cy.contains(/confiance/i);
  }
  getHistoryRows() {
    return cy.get('table tbody tr');
  }
}
export default new PredictionPage();