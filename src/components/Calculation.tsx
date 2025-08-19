import React, { Component } from "react";

export default class Calculation extends Component {
  render() {
    const a: number = 10;
    const b: number = 10;

    const add = (x: number, y: number): number => x + y;
    const subtract = (x: number, y: number): number => x - y;
    const multiply = (x: number, y: number): number => x * y;
    const divide = (x: number, y: number): number => (y !== 0 ? x / y : NaN);

    return (
      <div>
        <h2>Danh sach ket qua</h2>
        <ul>
          <li>{a} + {b} = {add(a, b)}</li>
          <li>{a} - {b} = {subtract(a, b)}</li>
          <li>{a} * {b} = {multiply(a, b)}</li>
          <li>{a} / {b} = {divide(a, b)}</li>
        </ul>
      </div>
    );
  }
}
