// pageSummary.class.js

class Summary extends Page {
  /**
   * Counts tasks with the specified status.
   * @param {string} status - The task status property.
   * @returns {number} The number of matching tasks.
   */
  countTasks(status) {
    return Join.tasks.filter((task) => task[status]).length;
  }

  /**
   * Counts urgent tasks that are not completed.
   * @returns {number} The number of open urgent tasks.
   */
  countUrgentTasks() {
    return Join.tasks.filter((task) => task.prio === "Urgent" && !task.done).length;
  }

  /**
   * Returns the earliest deadline of all open tasks,
   * including overdue tasks.
   * @returns {string} The formatted deadline or a fallback message.
   */
  getNextDeadline() {
    const openTasks = Join.tasks.filter((task) => !task.done);

    if (openTasks.length === 0) {
      return "No open tasks";
    }

    const sortedTasks = openTasks.sort((a, b) => a.date - b.date);

    return sortedTasks[0].date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  /**
   * Generates the summary page with task statistics
   * and a personalized greeting.
   * @returns {string} The HTML template of the summary page.
   */
  summaryContent() {
    const daytime = Join.sayDaytime();

    const greetedUser = Join.signedAccount.name === "Guest" ? "" : Join.signedAccount.name;
    return /*html*/ `
        <div id="summery" class="summery">
        <div id="welcomeOverlay" class="welcome-animation-overlay d-none">
            <h1 class="welcome-respon-headline">${daytime}</h1><h1 class="welcome-respon-headline">${greetedUser}</h1>
        </div>
            <div class="summeryHeadline">
                <h1>Join 704</h1>
                <img src="./IMG/Vector 3.png" alt="">
                <p>Key Metrics at a Glance</p>
            </div>
            <div class="seperating-line-res">
                <img src="./IMG/vector-5.png" alt="">
            </div>
            <div class="contentArea">
                <div class="chipsArea">
                    <div class="greetingAreaRes"><h3>${daytime}</h3><h4>${greetedUser}</h4></div>
                    <div class="chipsAreaRow">
                        <div class="chip2x" onclick="boardPage()">
                            <div class="chipIcon" ></div>
                            <div class="chipData2x">
                                <h1>${this.countTasks("todo")}</h1>
                                <p>to do</p>
                            </div>
                        </div>
                        <div class="chip2x" onclick="boardPage()">
                            <div class="chipIcon2" ></div>
                            <div class="chipData2x">
                                <h1>${this.countTasks("done")}</h1>
                                <p>Done</p>
                            </div>

                        </div>
                    </div>
                    <div class="chipsAreaRow">
                        <div class="chip1x" onclick="boardPage()">
                            <img class="chipIcon" src=${"./IMG/urgent.png"} alt="">
                            <div>
                                <h1>${this.countUrgentTasks()}</h1>
                                <p>Urgent</p>
                            </div>
                            <img src="./IMG/Vector 5.png" alt="">
                            <div class="chipData1x">
                                <h2>${this.getNextDeadline()}</h2>
                                <p>Upcoming Deadline</p>
                            </div>
                        </div>
                    </div>
                    <div class="chipsAreaRow">
                        <div class="chip3x" onclick="boardPage()">
                            <div class="chipData3x">
                                <h2>${Join.tasks.length}</h2>
                                <p>Tasks in<br>Board</p>
                            </div>
                        </div>
                        <div class="chip3x">
                            <div class="chipData3x" onclick="boardPage()">
                                <h2>${this.countTasks("progress")}</h2>
                                <p>Tasks in<br>Progress</p>
                            </div>
                        </div>
                        <div class="chip3x">
                            <div class="chipData3x" onclick="boardPage()">
                                <h2>${this.countTasks("feedback")}</h2>
                                <p>Awaiting<br>Feedback</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div> </div>
                    </div>
                    <div></div>
                </div>
                <div class="greetingArea"><h3>${daytime}</h3><h4>${greetedUser}</h4></div>
            </div>
        </div>

            `;
  }
}
