const QUIZ_TITLE = "Research Methodology";
const QUIZ_SECONDS = 45;
const QUIZ_MUSIC = "https://www.youtube.com/watch?v=oPVte6aMprI";
const EXAM_QUESTIONS = [
  { id: 1, question: "What is the mode?", options: ["The middle value in a data set", "The average of all values", "The most frequent value", "The difference between the highest and lowest values"], correctIndex: 2 },
  { id: 2, question: "What does the mean measure?", options: ["The most common value", "The middle value", "The spread of values", "The average of all values"], correctIndex: 3 },
  { id: 3, question: "What is the median?", options: ["The middle value", "The most frequent value", "The average of the values", "The range of the data"], correctIndex: 0 },
  { id: 4, question: "What does quantitative mean?", options: ["Data based on literature review", "Data based on numbers", "Data based on interviews", "Data based on opinions"], correctIndex: 1 },
  { id: 5, question: "You interview 50 teachers in UB. The 50 teachers are the...", options: ["Population", "Parameter", "Sample", "Variable"], correctIndex: 2 },
  { id: 6, question: "What is a population in statistics?", options: ["The entire group being studied", "A small selected group", "A variable of the participants", "All people"], correctIndex: 0 },
  { id: 7, question: "A hypothesis is", options: ["a fact", "a prediction", "a formula", "a result"], correctIndex: 1 },
  { id: 8, question: "The null hypothesis states that:", options: ["One variable causes another", "There is no significant effect", "There is always an effect", "The hypothesis is correct"], correctIndex: 1 },
  { id: 9, question: "What's an outlier?", options: ["A very average value", "A very random value", "A very high or low value", "A value out of the range"], correctIndex: 2 },
  { id: 10, question: "What does this graph show?", image: "Exams/images/positive-skew.png", options: ["Platykurtic distribution", "Negatively skewed distribution", "Leptokurtic distribution", "Positively skewed distribution"], correctIndex: 3 },
  { id: 11, question: "What type of graph is this?", image: "Exams/images/bar-chart.png", options: ["Bar chart", "Bar pie", "Bar box", "Bar line"], correctIndex: 0 },
  { id: 12, question: "What type of graph is this?", image: "Exams/images/scatter-plot.png", options: ["Scatter plot", "Clustered strata", "Negative correlation", "Histogram"], correctIndex: 0 },
  { id: 13, question: "You test a new teaching method. This is...", options: ["Descriptive research", "Experimental research", "Correlational research", "Literature review"], correctIndex: 1 },
  { id: 14, question: "What is the independent variable?", options: ["The variable that is measured", "The variable that doesn't change", "The variable that is changed", "The variable of the distribution"], correctIndex: 2 },
  { id: 15, question: "You study how exercise affects mood. What is the dependent variable?", options: ["Amount of exercise", "Participants' mood scores", "Duration of the study", "Research hypothesis"], correctIndex: 1 }
];
