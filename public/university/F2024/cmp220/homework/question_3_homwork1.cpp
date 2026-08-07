#include <iostream>
using namespace std;
int main() {
    int row, col;
    // Asking user for dimensions of the array
    cout << "what are the dimensions of the array: "; cin >> row >> col;
    // Dynamically allocating memory for a 2D array of type double
    int **arr = new int*[row];
    for(int i = 0;i<row;i++){
        arr[i] = new int[col];
    }
    
    // Filling the array with user input
    
    cout << "Enter the elements of the array :" << endl;
    for(int i =0;i<row;i++){
        for(int j = 0;j<col;j++){
            cin >> arr[i][j];
        }
    }
    // Finding the maximum element
    double maxElement = arr[0][0];
    for(int i =0;i<row;i++){
        for(int j = 0;j<col;j++){
            if(arr[i][j] > maxElement)
                maxElement = arr[i][j];
        }
    }
    // Printing the maximum element
    cout << "the maximum element is: " << maxElement << endl;
    // Deallocating memory
    for(int i = 0;i< row;i++){
        delete[] arr[i];
    }
    delete[] arr;
return 0;
}

