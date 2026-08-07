#include <iostream>
using namespace std;



int add(int, int, int);
int subtract(int, int);
int main() {
    // Declare a pointer to add function
    int (*ptradd)(int,int,int);
    // Assign the address of the add function to the pointer
    ptradd = &add;
    // Use the function pointer to call the add function and assign the sum to result1
    int result1 = ptradd(12,5,3);
    cout << "Result of addition using pointer: " << result1 << endl;
    // Declare a pointer to subtract function
    int (*ptrsub)(int,int);
    // Assign the address of the sub function to the pointer 2
    ptrsub = subtract;
    // Use the function pointer to call the subtract function and assign the subtraction value to result2
    int result2 = ptrsub(12,5);
    cout << "Result of subtraction using function pointer: " << result2 << endl;
    return 0;
}



int add(int a, int b, int c)
{
    return a+b+c;
}

int subtract(int a, int b)
{
    return a-b;
}

