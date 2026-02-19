const questions = {
  "Basics of Programming": [
    {
      question: "What is a variable?",
      options: ["Container for data", "Loop", "Function", "Compiler"],
      answer: 0
    },
    {
      question: "Which is a programming language?",
      options: ["HTML", "CSS", "Python", "HTTP"],
      answer: 2
    },
    {
      question: "What does 'if' statement do?",
      options: ["Loop execution", "Conditional execution", "Define function", "Store data"],
      answer: 1
    },
    {
      question: "Which symbol is used for comments in JavaScript?",
      options: ["//", "/* */", "#", "<!-- -->"],
      answer: 0
    },
    {
      question: "What is the result of 2 + 3 * 4?",
      options: ["20", "14", "24", "10"],
      answer: 1
    }
  ],

  "Machine Learning Basics": [
    {
      question: "ML stands for?",
      options: ["Machine Language", "Manual Learning", "Machine Learning", "Meta Logic"],
      answer: 2
    },
    {
      question: "Which is supervised learning?",
      options: ["Clustering", "Regression", "Association", "Dimensionality reduction"],
      answer: 1
    },
    {
      question: "Which algorithm is used for classification?",
      options: ["Linear Regression", "Decision Tree", "K-Means", "PCA"],
      answer: 1
    },
    {
      question: "Overfitting occurs when?",
      options: ["Model is too simple", "Model performs poorly on training data", "Model performs well on training but poorly on test data", "Model has no features"],
      answer: 2
    },
    {
      question: "What is the main purpose of feature scaling?",
      options: ["Reduce features", "Normalize data range", "Increase dataset size", "Improve accuracy automatically"],
      answer: 1
    }
  ],

  "Neural Networks Basics": [
    {
      question: "Neural networks are inspired by?",
      options: ["CPU", "Human brain", "Compiler", "OS"],
      answer: 1
    },
    {
      question: "Basic unit of neural network?",
      options: ["Node", "Neuron", "Weight", "Bias"],
      answer: 1
    },
    {
      question: "What function introduces non-linearity in NN?",
      options: ["Linear function", "Activation function", "Loss function", "Gradient function"],
      answer: 1
    },
    {
      question: "Which algorithm is used to train neural networks?",
      options: ["K-Means", "Gradient Descent", "Decision Tree", "Naive Bayes"],
      answer: 1
    },
    {
      question: "What is overfitting in neural networks?",
      options: ["Model performs poorly on all data", "Model memorizes training data and fails on new data", "Model underperforms only on test data", "Model has too few neurons"],
      answer: 1
    }
  ]
};

module.exports = questions;
