import { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import AddQuestion from "./components/AddQuestion";
import QuestionsList from "./components/QuestionsList";
import ToastMessage from "./components/ToastMessage";

function App() {
  const [toast, setToast] = useState({ show: false, msg: "" });

  const deleteAll = () => {
    setQuestions([]);
    setToast({ show: true, msg: "🗑️ تم مسح كل الأسئلة" });
  };

  const [questions, setQuestions] = useState(() => {
    const saved = localStorage.getItem("questions");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("questions", JSON.stringify(questions));
  }, [questions]);

  const addQuestion = (q, a) => {
    setQuestions([...questions, { id: Date.now(), question: q, answer: a }]);
    setToast({ show: true, msg: " تم إضافة السؤال" });
  };

  const deleteQuestion = (id) => {
    setQuestions(questions.filter((q) => q.id !== id));
    setToast({ show: true, msg: " تم حذف السؤال" });
  };

  return (
    <Container className="py-5">
      <AddQuestion addQuestion={addQuestion} />
      <QuestionsList
        questions={questions}
        deleteQuestion={deleteQuestion}
        deleteAll={deleteAll}
      />
      <ToastMessage toast={toast} setToast={setToast} />
    </Container>
  );
}

export default App;
