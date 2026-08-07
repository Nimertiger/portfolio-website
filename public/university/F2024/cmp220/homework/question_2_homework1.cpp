#include <iostream>
using namespace std;
int sumArray(int*, int);
int main() {
    int size;
    
    cout << "plese enter the size of the array: "; cin >> size;
    int *arr = new int[size];
   
   // Filling the array with user input
    cout << "Enter the elements of the array:" << endl;
    for(int i = 0;i<size;i++)
        cin >> arr[i];
    
    
    
    // Passing the array to sumArray function and capturing the returned sum
    int sum  = sumArray(arr, size);
    // Printing the sum of the array elements
    cout << "The sum of the array is: "; cout << sum;
    // Deallocating memory
    delete[] arr;

    return 0;
}
    // Function to calculate the sum of the elements of the array

int sumArray(int* array, int size) {
    int sum = 0;
    for (int i = 0; i < size; ++i) {
     sum += array[i];
    }
    return sum;
}

