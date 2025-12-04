import { useState } from "react";
import { Card, Button } from "react-bootstrap";

export default function QuestionsList({
  questions,
  deleteQuestion,
  deleteAll,
}) {
  const [openId, setOpenId] = useState(null);

  return (
    <>
      {questions.map((item) => (
        <Card key={item.id} className="mb-3 p-3">
          <div
            className="d-flex justify-content-between align-items-center"
            style={{ cursor: "pointer" }}
            onClick={() => setOpenId(openId === item.id ? null : item.id)}
          >
            <h5 className="m-0">{item.question}</h5>

            <span style={{ fontSize: "20px" }}>
              {openId === item.id ? "▲" : "▼"}
            </span>
          </div>

          {openId === item.id && (
            <div className="mt-3 p-3 border rounded bg-light">
              <p className="text-muted mb-3">{item.answer}</p>

              <Button
                variant="danger"
                size="sm"
                onClick={() => deleteQuestion(item.id)}
              >
                حذف
              </Button>
            </div>
          )}
        </Card>
      ))}

      {questions.length > 0 && (
        <div className="text-center mt-4">
          <Button variant="danger" onClick={deleteAll}>
            مسح الكل
          </Button>
        </div>
      )}
    </>
  );
}
