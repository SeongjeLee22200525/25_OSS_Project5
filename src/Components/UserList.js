import React, { useEffect, useMemo, useState } from "react";
import { Button, Container, Form, Modal, Table } from "react-bootstrap";
import AddUser from "./AddUser";

const API = "http://localhost:3001/users";

export default function UserList() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [show, setShow] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    try {
      const r = await fetch(API);
      const data = await r.json();
      setItems(data || []);
    } catch (e) {
      console.error(e);
      alert("목록 조회 실패");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onAdded = () => load();

  const onEdit = (row) => {
    setSelected({ ...row, isActive: !!row.isActive });
    setShow(true);
  };

  const onDelete = async (id) => {
    if (!window.confirm("정말 삭제할까요?")) return;
    try {
      const r = await fetch(`${API}/${id}`, { method: "DELETE" });
      if (!r.ok) throw new Error("Delete failed");
      load();
    } catch (e) {
      console.error(e);
      alert("삭제 실패");
    }
  };

  const saveEdit = async () => {
    if (!selected) return;
    try {
      const r = await fetch(`${API}/${selected.id}`, {
        method: "PUT",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          id: selected.id,
          name: selected.name,
          email: selected.email,
          designation: selected.designation,
          phone: selected.phone,
          location: selected.location,
          isActive: !!selected.isActive
        })
      });
      if (!r.ok) throw new Error("Update failed");
      setShow(false);
      load();
    } catch (e) {
      console.error(e);
      alert("수정 실패");
    }
  };

  const columns = useMemo(
    () => [
      { key: "id", label: "Id" },
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "designation", label: "Designation" },
      { key: "phone", label: "Phone" },
      { key: "location", label: "Location" },
      { key: "isActive", label: "Status" },
      { key: "actions", label: "Actions" }
    ],
    []
  );

  return (
    <Container className="py-3">
      <AddUser onAdded={onAdded} />

      <h5 className="mt-4 mb-2">User List</h5>

      <div className="table-responsive">
        <Table striped hover className="align-middle">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key}>{c.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={columns.length}>Loading...</td>
              </tr>
            ) : items.length === 0 ? (
              <tr>
                <td colSpan={columns.length}>No data</td>
              </tr>
            ) : (
              items.map((ele) => (
                <tr key={ele.id}>
                  <td>{ele.id}</td>
                  <td>{ele.name}</td>
                  <td>{ele.email}</td>
                  <td>{ele.designation}</td>
                  <td>{ele.phone}</td>
                  <td>{ele.location}</td>
                  <td>
                    <span
                      className={
                        "badge-status " + (ele.isActive ? "active" : "inactive")
                      }
                    >
                      {ele.isActive ? "Active" : "Inactive"}
                    </span>
                  </td>
                  <td>
                    <Button
                      size="sm"
                      variant="outline-secondary"
                      className="me-2"
                      onClick={() => onEdit(ele)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="sm"
                      variant="outline-danger"
                      onClick={() => onDelete(ele.id)}
                    >
                      Delete
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      </div>

      {/* Edit Modal */}
      <Modal show={show} onHide={() => setShow(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selected && (
            <Form>
              <Form.Group className="mb-2">
                <Form.Label>Name</Form.Label>
                <Form.Control
                  value={selected.name || ""}
                  onChange={(e) =>
                    setSelected({ ...selected, name: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  value={selected.email || ""}
                  onChange={(e) =>
                    setSelected({ ...selected, email: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Designation</Form.Label>
                <Form.Select
                  value={selected.designation || "Software Engineer"}
                  onChange={(e) =>
                    setSelected({ ...selected, designation: e.target.value })
                  }
                >
                  <option>Software Engineer</option>
                  <option>Sr. Software Engineer</option>
                  <option>Tech Lead</option>
                  <option>Manager</option>
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  value={selected.phone || ""}
                  onChange={(e) =>
                    setSelected({ ...selected, phone: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Group className="mb-2">
                <Form.Label>Location</Form.Label>
                <Form.Control
                  value={selected.location || ""}
                  onChange={(e) =>
                    setSelected({ ...selected, location: e.target.value })
                  }
                />
              </Form.Group>

              <Form.Check
                className="mt-2"
                type="checkbox"
                label="Active"
                checked={!!selected.isActive}
                onChange={(e) =>
                  setSelected({ ...selected, isActive: e.target.checked })
                }
              />
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShow(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={saveEdit}>
            Save
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}
