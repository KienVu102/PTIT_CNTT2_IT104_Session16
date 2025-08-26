import { Component } from "react";

export default class Ex1 extends Component {
  render() {
    const subject: string[] = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontFamily: "sans-serif",
        }}
      >
        <h1>Danh sách môn học</h1>
        <div>
          {subject.map((item) => (
            <p
              style={{
                backgroundColor: "#e0f7fa",
                width: "200px",
                height: "30px",
                textAlign: "center",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "5px",
              }}
            >
              {item}
            </p>
          ))}
        </div>
      </div>
    );
  }
}
