// ============================================================
//  ONE QUIZ = ONE FILE in the Exams/ folder.
// ============================================================
const QUIZ_TITLE = "Intro to Statistics";
const QUIZ_SECONDS = 45;
const QUIZ_MUSIC = "https://www.youtube.com/watch?v=oPVte6aMprI";
const EXAM_QUESTIONS = [
  { id: 1,  question: "What is the mode?", options: ["The middle value in a data set", "The average of all values", "The most frequently occurring value", "The difference between the highest and lowest values"], correctIndex: 2 },
  { id: 2,  question: "What does the mean measure?", options: ["The most common value", "The middle value", "The spread of values", "The average of all values"], correctIndex: 3 },
  { id: 3,  question: "What is the median?", options: ["The middle value when the data is ordered", "The most frequent value", "The average of the values", "The range of the data"], correctIndex: 0 },
  { id: 4,  question: "What does \"quantitative\" mean?", options: ["Data based on opinions", "Data based on numbers", "Data based on interviews", "Data based on observations only"], correctIndex: 1 },
  { id: 5,  question: "What is a sample?", options: ["The whole group being studied", "The average of the population", "A smaller part of the population", "A type of graph"], correctIndex: 2 },
  { id: 6,  question: "What is a population in statistics?", options: ["The entire group being studied", "A small selected group", "The number of people in a city", "A type of sample"], correctIndex: 0 },
  { id: 7,  question: "What is a hypothesis?", options: ["A proven fact", "A type of graph", "The result of an experiment", "A testable statement or prediction"], correctIndex: 3 },
  { id: 8,  question: "What does standard deviation measure?", options: ["The average value", "How spread out the values are", "The most common value", "The middle value"], correctIndex: 1 },
  { id: 9,  question: "What are references in a research paper?", options: ["The author's opinions", "The results of the study", "Sources cited to support the work", "The appendices"], correctIndex: 2 },
  { id: 10, question: "What does this graph show?", image: "images/positive-skew.png", options: ["Normal distribution", "Negatively skewed distribution", "Uniform distribution", "Positively skewed distribution"], correctIndex: 3 },
  { id: 11, question: "What type of graph is this?", image: "images/scatter-plot.png", options: ["Bar chart", "Scatter plot", "Pie chart", "Line graph"], correctIndex: 1 },
  { id: 12, question: "What type of graph is this?", image: "images/bar-chart.png", options: ["Scatter plot", "Pie chart", "Bar chart", "Histogram"], correctIndex: 2 },
  { id: 13, question: "What is experimental research?", options: ["Observing people without changing anything", "Research that manipulates variables to test cause and effect", "Research based only on surveys", "Research that reviews existing studies"], correctIndex: 1 },
  { id: 14, question: "What is the independent variable?", options: ["The variable that is measured", "The variable that stays constant", "The variable that is changed or controlled by the researcher", "The result of the experiment"], correctIndex: 2 },
  { id: 15, question: "What is the dependent variable?", options: ["The variable that is measured and responds to change", "The variable that the researcher changes", "The variable that stays the same", "The variable that defines the population"], correctIndex: 0 }
];
