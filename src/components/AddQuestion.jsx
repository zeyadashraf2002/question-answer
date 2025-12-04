import { useState } from "react";
import { Form, Button, Card } from "react-bootstrap";

export default function AddQuestion({ addQuestion }) {
  const [q, setQ] = useState("");
  const [a, setA] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!q.trim() || !a.trim()) return;
    addQuestion(q, a);
    setQ("");
    setA("");
  };

  return (
    <Card className="mb-4 p-3">
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>السؤال</Form.Label>
          <Form.Control
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="اكتب السؤال..."
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>الإجابة</Form.Label>
          <Form.Control
            type="text"
            value={a}
            onChange={(e) => setA(e.target.value)}
            placeholder="اكتب الإجابة..."
          />
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100">
          إضافة السؤال
        </Button>
      </Form>
    </Card>
  );
}
