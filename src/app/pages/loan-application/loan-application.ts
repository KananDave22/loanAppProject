import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiResponseModel, Application, Loan } from '../../model/application.model';
import { Master } from '../../Service/master';

@Component({
  selector: 'app-loan-application',
  imports: [FormsModule],
  templateUrl: './loan-application.html',
  styleUrl: './loan-application.css',
})
export class LoanApplication {
  // Here we need to create 2 instances Application and Loan, the model that we had created
  // We have created 2 classes and that we have imported into our component
  // Now we will bind this to our html
  application : Application = new Application();
  loan : Loan = new Loan();

  // Here we are going to use that service that we have  created
  mastersrv = inject(Master);

  addLoan(){
    // Here we will adding a Local Variable bcz the aaray value keeps the same state as the one that gets added in the column
    // We have to detach this object with the array in the object

    // Here (this.loan) -> is an object, we're converting to string
    // const strObj = JSON.stringify(this.loan);

    // // Deserializing String -> object
    // // This creates a completely new object in the memory
    // const newObj = JSON.parse(strObj)

    // Can compress into one line also
    const newObj = JSON.parse(JSON.stringify(this.loan));
    this.application.Loans.unshift(newObj);
    // this.loan = new Loan();
  }

  onSubmit(){
    debugger
    this.mastersrv.addNewApplication(this.application).subscribe((Result : ApiResponseModel) => {
      if(Result.result){
        alert(Result.message)
      }
    },(error)=>{
      console.log(error);
    })
  }
}
