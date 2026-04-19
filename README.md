# Steps for building the website

## TODO system:
Each todo will hold the following:
- title
- description
- dueDate
- status

## Project system:
Project will be the manager for all the todos

it will hold:
- project name
- todos

Operations:
- change the project name
- Create/Update/Remove/Read todos

## Event system
I will need something to notify if anything have changed.
Javascript does have an event system but after 3 times of trying to make
this project I understood that it won't really do the job.

Therefor I will create my own Event system.

Operations will be:

- Subscribe/Unsubscribe to event
- Notify all the subscribers that event had happend.

It will mostly help in the UI.


# Notes

Yeah I have been building this project for quite a while with a lot of failed
attempts. I have over enginnered it to the point that If I wanted to change something
I would have to change it across all the project and it became.. well redundent.

I do hope that this time it will be cleaner and more effecient.

Some notes to self:

- Start by seperating everything to its own files.
- Build the event system first and then all the others.
- Don't think about UI until everything is ready to go.
- USE EXTERNAL CSS LIBRARY I AM NOT A GOOD DESIGNER (feels bad man...);
