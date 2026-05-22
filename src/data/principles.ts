import type { Principle } from '../types';

export const PRINCIPLES: Principle[] = [
  {
    id: 'S',
    letter: 'S',
    name: 'Single Responsibility',
    fullName: 'Single Responsibility Principle',
    description:
      'A class should have only one reason to change. Each class should own a single part of the functionality.',
    color: 'blue',
    keyRule: 'One class → one job',
    violationSummary: 'UserManager handles DB, email, reporting, auth & logging — 5 reasons to change.',
    compliantSummary: 'Five focused classes, each owning one concern and one reason to change.',
  },
  {
    id: 'O',
    letter: 'O',
    name: 'Open / Closed',
    fullName: 'Open/Closed Principle',
    description:
      'Software entities should be open for extension but closed for modification. Add new behavior by writing new code, not editing existing code.',
    color: 'violet',
    keyRule: 'Extend, don\'t modify',
    violationSummary: 'Adding a new shape forces editing AreaCalculator\'s if-else chain.',
    compliantSummary: 'New shapes plug in via the Shape interface — existing code is untouched.',
  },
  {
    id: 'L',
    letter: 'L',
    name: 'Liskov Substitution',
    fullName: 'Liskov Substitution Principle',
    description:
      'Subtypes must be substitutable for their base types without altering program correctness. Derived classes must honor the contract of the base class.',
    color: 'amber',
    keyRule: 'Subclasses must honor the parent contract',
    violationSummary: 'Square extends Rectangle but breaks setWidth/setHeight behavior — not substitutable.',
    compliantSummary: 'Rectangle and Square both implement Shape directly — fully substitutable.',
  },
  {
    id: 'I',
    letter: 'I',
    name: 'Interface Segregation',
    fullName: 'Interface Segregation Principle',
    description:
      'Clients should not be forced to depend on interfaces they do not use. Prefer many small, focused interfaces over one large general-purpose one.',
    color: 'rose',
    keyRule: 'Small, focused interfaces',
    violationSummary: 'Robot is forced to implement eat() and sleep() from the fat IWorker interface.',
    compliantSummary: 'Three focused interfaces — Robot implements only IWorkable.',
  },
  {
    id: 'D',
    letter: 'D',
    name: 'Dependency Inversion',
    fullName: 'Dependency Inversion Principle',
    description:
      'High-level modules should not depend on low-level modules. Both should depend on abstractions. Details should depend on abstractions, not the other way around.',
    color: 'emerald',
    keyRule: 'Depend on abstractions, not concretions',
    violationSummary: 'OrderService directly instantiates MySQLDatabase and GmailNotifier — tightly coupled.',
    compliantSummary: 'OrderService depends on IDatabase and INotifier — implementations are swappable.',
  },
];
