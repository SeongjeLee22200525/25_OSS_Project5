import React, { useState } from "react";
import { Button, Col, Container, Form, Row } from "react-bootstrap";

const initialUser = {
  name: "",
  email: "",
  designation: "Software Engineer",
  phone: "",
  location: "",
  isActive: false
};

export default function AddUser({ onAdded }) {
  const [form, setForm] = useState(initialUser);
  const [saving, setSaving] = useState(false);

  const ch = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email) {
      alert("Name과 Email은 필수입니다.");
      return;
    }
    setSaving(true);
    try {
      const r = await fetch("http://localhost:3001/users", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          designation: form.designation,
          phone: form.phone,
          location: form.location,
          isActive: !!form.isActive
        })
      });
      if (!r.ok) throw new Error("Create failed");
      setForm(initialUser);
      onAdded && onAdded();
    } catch (err) {
      console.error(err);
      alert("추가 실패");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container className="my-3">
      <Form onSubmit={submit}>
        <Row className="g-3">
          <Col md={6}>
            <Form.Label>Name</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={ch}
              placeholder="홍길동"
            />
          </Col>
          <Col md={6}>
            <Form.Label>Email</Form.Label>
            <Form.Control
              name="email"
              type="email"
              value={form.email}
              onChange={ch}
              placeholder="user@example.com"
            />
          </Col>

          <Col md={6}>
            <Form.Label>Designation</Form.Label>
            <Form.Select
              name="designation"
              value={form.designation}
              onChange={ch}
            >
              <option>Software Engineer</option>
              <option>Sr. Software Engineer</option>
              <option>Tech Lead</option>
              <option>Manager</option>
            </Form.Select>
          </Col>
          <Col md={6}>
            <Form.Label>Phone</Form.Label>
            <Form.Control
              name="phone"
              value={form.phone}
              onChange={ch}
              placeholder="010-1234-5678"
            />
          </Col>

          <Col md={6}>
            <Form.Label>Location</Form.Label>
            <Form.Control
              name="location"
              value={form.location}
              onChange={ch}
              placeholder="City"
            />
          </Col>
          <Col md={6} className="d-flex align-items-end">
            <Form.Check
              type="checkbox"
              id="isActive"
              name="isActive"
              checked={!!form.isActive}
              onChange={ch}
              label="Active"
            />
          </Col>

          <Col md={12} className="mt-2">
            <Button type="submit" disabled={saving}>
              {saving ? "Saving..." : "Add User"}
            </Button>
          </Col>
        </Row>
      </Form>
    </Container>
  );
}
