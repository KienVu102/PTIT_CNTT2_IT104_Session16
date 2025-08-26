import { Component } from "react";

type StateType = {
  isLoggin: boolean;
};

export default class LoginStatus extends Component<object, StateType> {
  constructor(props: object) {
    super(props);

    this.state = {
      isLoggin: false,
    };
  }

  handleLoggin = () => {
    this.setState({ isLoggin: !this.state.isLoggin });
  };

  render() {
    return (
      <div
        style={{
          backgroundColor: "#f0f8ff",
          padding: "20px",
          borderRadius: "14px",
          width: "300px",
          textAlign: "center",
          margin: "20px auto",
          boxShadow: "0 0 10px rgba(0,0,0,0.5)",
          fontFamily: "Arial, sans-serif",
        }}
      >
        {this.state.isLoggin ? (
          <h2 style={{ fontSize: "18px", fontWeight: "bold" }}>
            ✅ Xin chào, User!
          </h2>
        ) : (
          <h2 style={{ fontSize: "18px", fontWeight: "bold" }}>
            🔒 Vui lòng đăng nhập để tiếp tục.
          </h2>
        )}

        <button
          style={{
            backgroundColor: "#1976d2",
            color: "#fff",
            border: "none",
            padding: "10px 20px",
            borderRadius: "8px",
            fontSize: "16px",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "10px",
          }}
          onClick={this.handleLoggin}
        >
          {this.state.isLoggin ? "Đăng xuất" : "Đăng nhập"}
        </button>
      </div>
    );
  }
}
