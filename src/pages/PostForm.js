import { useState } from "react";
import Input from "../components/Input";
import Button from "../components/Button";
import Card from "../components/Card";

function PostForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <div className="form-container">
      <Card>
        <h2>Contact Form</h2>

        <Input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <Input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Button
          text="Submit"
          color="success"
          size="medium"
          type="submit"
        />
      </Card>
    </div>
  );
}

export default PostForm;
