const { defineConfig } = require("cypress"); 

//importando a biblioteca do cucumber 
const cucumber = require('cypress-cucumber-preprocessor').default; 

module.exports = defineConfig({ 
  allowCypressEnv: false, 
  
  e2e: { 
    //Habilitando os arquivos de extensão .feature (Gherkin) 
    specPattern: '**/*.feature', 
    setupNodeEvents(on, config) { 
      //Evento para executar o cucumber 
      on('file:preprocessor', cucumber()) 
    }, 
  }, 
}); 