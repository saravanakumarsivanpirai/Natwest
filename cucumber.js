const common = `--require features/support/hooks.js --require features/step_definitions/**/*.js --format progress-bar --format html:cucumber-report.html --timeout 300000`;

export default {
  default: common,
};
